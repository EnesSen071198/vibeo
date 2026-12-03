plugins {
    id("com.android.application")
}

android {
    namespace = "com.enessen.vibeo"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.enessen.vibeo"
        minSdk = 24
        targetSdk = 36
        versionCode = 6
        versionName = "2.4"
    }

    buildTypes {
        release {
            // Signed outside the build with the upload key (never committed). See README.
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    lint {
        abortOnError = false
    }
}
