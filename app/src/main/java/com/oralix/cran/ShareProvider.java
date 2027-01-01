package com.oralix.cran;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

/** Donne à lire une seule image, celle de fin de séance, à l'application choisie pour le partage. */
public class ShareProvider extends ContentProvider {
    static File file(Context c) {
        return new File(c.getCacheDir(), "partage.png");
    }

    /** L'adresse change à chaque partage pour que l'aperçu ne montre pas l'ancienne image. */
    static Uri uri(Context c) {
        return Uri.parse("content://" + c.getPackageName() + ".share/cran-" + file(c).lastModified() + ".png");
    }

    @Override
    public boolean onCreate() {
        return true;
    }

    @Override
    public String getType(Uri uri) {
        return "image/png";
    }

    @Override
    public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        return ParcelFileDescriptor.open(file(getContext()), ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override
    public Cursor query(Uri uri, String[] projection, String selection, String[] args, String order) {
        String[] names = projection != null ? projection : new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        Object[] row = new Object[names.length];
        for (int i = 0; i < names.length; i++) {
            if (OpenableColumns.DISPLAY_NAME.equals(names[i])) row[i] = "cran.png";
            else if (OpenableColumns.SIZE.equals(names[i])) row[i] = file(getContext()).length();
        }
        MatrixCursor cursor = new MatrixCursor(names, 1);
        cursor.addRow(row);
        return cursor;
    }

    @Override
    public Uri insert(Uri uri, ContentValues values) {
        return null;
    }

    @Override
    public int delete(Uri uri, String selection, String[] args) {
        return 0;
    }

    @Override
    public int update(Uri uri, ContentValues values, String selection, String[] args) {
        return 0;
    }
}
