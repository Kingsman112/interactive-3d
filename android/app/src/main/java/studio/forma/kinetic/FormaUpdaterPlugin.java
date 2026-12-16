package studio.forma.kinetic;

import android.content.Intent;
import android.content.ComponentName;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.webkit.MimeTypeMap;

import androidx.core.content.FileProvider;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@CapacitorPlugin(name = "FormaUpdater")
public class FormaUpdaterPlugin extends Plugin {
    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private static final String API = "https://api.github.com/repos/Kingsman112/interactive-3d/releases/latest";

    @PluginMethod
    public void check(PluginCall call) {
        executor.execute(() -> {
            try {
                JSONObject release = readJson(API);
                JSONArray assets = release.optJSONArray("assets");
                JSONObject apk = null, checksum = null;
                if (assets != null) for (int i = 0; i < assets.length(); i++) {
                    JSONObject asset = assets.getJSONObject(i);
                    String name = asset.optString("name").toLowerCase(Locale.ROOT);
                    if (name.endsWith(".apk") && apk == null) apk = asset;
                    if ((name.endsWith(".sha256") || name.endsWith(".sha256.txt")) && checksum == null) checksum = asset;
                }
                if (apk == null) { call.reject("The latest release has no APK asset"); return; }
                String current = getContext().getPackageManager().getPackageInfo(getContext().getPackageName(), 0).versionName;
                String latest = release.optString("tag_name", release.optString("name", ""));
                String latestClean = latest.replaceFirst("^[vV]", "");
                JSObject out = new JSObject();
                out.put("currentVersion", current);
                out.put("latestVersion", latestClean);
                out.put("updateAvailable", compareVersions(latestClean, current) > 0);
                out.put("releaseNotes", release.optString("body", ""));
                out.put("publishedAt", release.optString("published_at", ""));
                out.put("size", apk.optLong("size", 0));
                out.put("apkUrl", apk.optString("browser_download_url"));
                if (checksum != null) out.put("sha256Url", checksum.optString("browser_download_url"));
                call.resolve(out);
            } catch (Exception e) { call.reject("Could not check for updates", e); }
        });
    }

    @PluginMethod
    public void download(PluginCall call) {
        String url = call.getString("url", "");
        String expected = call.getString("sha256", "");
        if (!isGithubDownload(url)) { call.reject("Download source is not an approved GitHub release"); return; }
        executor.execute(() -> {
            File target = new File(getContext().getCacheDir(), "forma-update.apk");
            try {
                HttpURLConnection connection = (HttpURLConnection) new URL(url).openConnection();
                connection.setRequestProperty("User-Agent", "Forma-Android");
                connection.setInstanceFollowRedirects(true);
                connection.connect();
                if (connection.getResponseCode() < 200 || connection.getResponseCode() >= 300) throw new Exception("HTTP " + connection.getResponseCode());
                long total = connection.getContentLengthLong();
                MessageDigest digest = MessageDigest.getInstance("SHA-256");
                try (InputStream input = new BufferedInputStream(connection.getInputStream()); FileOutputStream output = new FileOutputStream(target)) {
                    byte[] buffer = new byte[64 * 1024]; int read; long done = 0, last = 0;
                    while ((read = input.read(buffer)) != -1) {
                        output.write(buffer, 0, read); digest.update(buffer, 0, read); done += read;
                        if (done - last > 128 * 1024 || (total > 0 && done == total)) {
                            last = done; JSObject progress = new JSObject(); progress.put("progress", total > 0 ? (double) done / total : 0); progress.put("bytes", done); progress.put("total", total); notifyListeners("downloadProgress", progress);
                        }
                    }
                } finally { connection.disconnect(); }
                String actual = hex(digest.digest());
                if (!expected.isEmpty() && !actual.equalsIgnoreCase(expected.trim().split("\\s+")[0])) { target.delete(); call.reject("Update checksum verification failed"); return; }
                if (!matchesInstalledSignature(target)) { target.delete(); call.reject("Update signing identity does not match this installation"); return; }
                JSObject out = new JSObject(); out.put("path", target.getAbsolutePath()); out.put("sha256", actual); call.resolve(out);
            } catch (Exception e) { target.delete(); call.reject("Update download failed", e); }
        });
    }

    @PluginMethod
    public void install(PluginCall call) {
        String path = call.getString("path", ""); File apk = new File(path);
        try {
            if (!apk.isFile() || !matchesInstalledSignature(apk)) { call.reject("APK verification failed"); return; }
            Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", apk);
            Intent intent = new Intent(Intent.ACTION_VIEW).setDataAndType(uri, "application/vnd.android.package-archive");
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent); call.resolve();
        } catch (Exception e) { call.reject("Could not launch Android installer", e); }
    }

    @PluginMethod
    public void setLiveWallpaper(PluginCall call) {
        try {
            String top = call.getString("top", "101117");
            String bottom = call.getString("bottom", "2b2434");
            String material = call.getString("material", "Forma");
            float yaw = call.getFloat("yaw", 0f);
            float pitch = call.getFloat("pitch", 0f);
            getContext().getSharedPreferences("forma_wallpaper", 0).edit()
                .putString("top", top).putString("bottom", bottom).putString("material", material)
                .putFloat("yaw", yaw).putFloat("pitch", pitch).apply();
            Intent intent = new Intent("android.service.wallpaper.CHANGE_LIVE_WALLPAPER");
            intent.putExtra("android.service.wallpaper.extra.LIVE_WALLPAPER_COMPONENT", new ComponentName(getContext(), FormaWallpaperService.class));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            call.resolve();
        } catch (Exception e) { call.reject("Could not open live wallpaper preview", e); }
    }

    private JSONObject readJson(String address) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(address).openConnection(); c.setRequestProperty("Accept", "application/vnd.github+json"); c.setRequestProperty("User-Agent", "Forma-Android");
        try (InputStream in = c.getInputStream(); java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream()) { byte[] b=new byte[8192]; int n; while((n=in.read(b))!=-1) out.write(b,0,n); return new JSONObject(new String(out.toByteArray(), "UTF-8")); } finally { c.disconnect(); }
    }
    private boolean isGithubDownload(String address) { try { URL u = new URL(address); return "https".equals(u.getProtocol()) && ("github.com".equals(u.getHost()) || "objects.githubusercontent.com".equals(u.getHost())) && u.getPath().contains("Kingsman112/interactive-3d"); } catch (Exception e) { return false; } }
    private boolean matchesInstalledSignature(File archive) throws Exception {
        PackageManager pm = getContext().getPackageManager(); PackageInfo installed = pm.getPackageInfo(getContext().getPackageName(), PackageManager.GET_SIGNING_CERTIFICATES); PackageInfo candidate = pm.getPackageArchiveInfo(archive.getAbsolutePath(), PackageManager.GET_SIGNING_CERTIFICATES);
        if (candidate == null || !getContext().getPackageName().equals(candidate.packageName)) return false;
        if (Build.VERSION.SDK_INT >= 28) return installed.signingInfo.getApkContentsSigners()[0].equals(candidate.signingInfo.getApkContentsSigners()[0]);
        return installed.signatures != null && candidate.signatures != null && installed.signatures[0].equals(candidate.signatures[0]);
    }
    private int compareVersions(String a, String b) { try { String[] x=a.split("\\."), y=b.split("\\."); for(int i=0;i<Math.max(x.length,y.length);i++){int p=i<x.length?Integer.parseInt(x[i].replaceAll("\\D.*","")):0,q=i<y.length?Integer.parseInt(y[i].replaceAll("\\D.*","")):0;if(p!=q)return p-q;} } catch(Exception ignored){} return a.compareTo(b); }
    private String hex(byte[] bytes) { StringBuilder s=new StringBuilder(); for(byte b:bytes)s.append(String.format(Locale.ROOT,"%02x",b)); return s.toString(); }
}
