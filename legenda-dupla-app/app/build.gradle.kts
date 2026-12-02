plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "app.legendadupla"
    compileSdk = 35

    defaultConfig {
        applicationId = "app.legendadupla.prototipo"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "0.1.0"
        // Phones are ARM; dropping x86 halves the size of the on-device translator library.
        ndk { abiFilters += listOf("arm64-v8a", "armeabi-v7a") }
    }

    packaging { jniLibs { useLegacyPackaging = true } }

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

    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20240303")
}
