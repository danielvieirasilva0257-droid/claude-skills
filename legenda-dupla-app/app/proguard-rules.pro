# Methods called from JavaScript must keep their names.
-keepclassmembers class app.legendadupla.MainActivity$Bridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes JavascriptInterface
