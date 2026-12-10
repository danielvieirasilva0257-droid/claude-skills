plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "app.legendadupla"
    compileSdk = 35
    ndkVersion = "27.2.12479018"

    defaultConfig {
        applicationId = "app.legendadupla.prototipo"
        minSdk = 26
        targetSdk = 35
        versionCode = 16
        versionName = "0.7.2"
        // Phones are ARM; dropping x86 halves the size of the on-device translator library.
        ndk { abiFilters += listOf("arm64-v8a", "armeabi-v7a") }
        // Whisper ("Tempo pela IA") only on 64-bit phones; on 32-bit the option says it is unavailable
        externalNativeBuild { cmake { abiFilters("arm64-v8a"); arguments += listOf("-DCMAKE_BUILD_TYPE=Release", "-DANDROID_STL=c++_static") } }
    }

    packaging { jniLibs { useLegacyPackaging = true } }

    externalNativeBuild { cmake { path = file("src/main/cpp/CMakeLists.txt"); version = "3.22.1" } }

    signingConfigs {
        // Fixed debug key kept in the repo so every build can update the installed app
        // (a new container would otherwise generate a different key and force an uninstall).
        create("fixo") {
            storeFile = file("debug-fixo.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
    }

    buildTypes {
        debug { signingConfig = signingConfigs.getByName("fixo") }
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.getByName("fixo")
        }
    }

    testOptions {
        unitTests.isIncludeAndroidResources = true
        unitTests.all {
            it.systemProperty("robolectric.dependency.repo.url", "https://maven-central.storage-download.googleapis.com/maven2/")
            it.systemProperty("robolectric.dependency.repo.id", "google-central-mirror")
            // optional end-to-end AI test: a host build of libldwhisper (see PASSO-A-PASSO)
            System.getenv("LD_WHISPER_HOST_LIB")?.let { lib -> it.systemProperty("java.library.path", lib) }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

kotlin {
    compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) }
}

dependencies {
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.recyclerview:recyclerview:1.4.0")
    implementation("androidx.webkit:webkit:1.12.1")
    // Free, unlimited, on-device EN->PT translation used when YouTube gives no Portuguese track.
    implementation("com.google.mlkit:translate:17.0.3")
    // floating translator over other apps: which language a text is in, and reading text from a screenshot (OCR)
    // (Play services versions: the models come with Google Play services, ~9 MB less in the APK)
    implementation("com.google.android.gms:play-services-mlkit-language-id:17.0.0")
    implementation("com.google.android.gms:play-services-mlkit-text-recognition:19.0.2")

    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20240303")
    // renders screens to PNG on the computer (no phone needed) to check the visuals
    testImplementation("org.robolectric:robolectric:4.14.1")
    testImplementation("androidx.test:core:1.6.1")
}
