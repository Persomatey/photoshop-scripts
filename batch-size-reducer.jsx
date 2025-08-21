#target photoshop

// Suppress dialogs
app.displayDialogs = DialogModes.NO;

// Ask user for the folder
var inputFolder = Folder.selectDialog("Select the folder with .tga files");

if (inputFolder != null) 
{
    // Get all .tga files
    var files = inputFolder.getFiles("*.tga");

    for (var i = 0; i < files.length; i++) 
    {
        var file = files[i];

        // Open the file
        var doc = app.open(file);

        // Resize image (scale down to 50%)
        doc.resizeImage(
            doc.width * 0.5,
            doc.height * 0.5,
            null,                   // keep resolution the same
            ResampleMethod.BICUBIC // smooth resampling
        );

        // Save over the original TGA
        var tgaSaveOptions = new TargaSaveOptions();
        tgaSaveOptions.alphaChannels = true; // preserve alpha if present
        doc.saveAs(file, tgaSaveOptions, true, Extension.LOWERCASE);

        // Close the document
        doc.close(SaveOptions.DONOTSAVECHANGES);
    }

    alert("All .tga files have been resized and saved.");
}
