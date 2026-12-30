import React, { useState, useEffect } from "react";
import { Card, Button, FileInput, Label } from "flowbite-react";
import { deleteFile, getAllFiles, uploadFile } from "./services/allApi";

const Home = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [files, setFiles] = useState([]);

  const getFiles = async () => {
    const result = await getAllFiles();
    setFiles(result.data);
  };

  useEffect(() => {
    getFiles();
  }, []);

  const handleChange = (e) => {
    const selectedFile = e.target.files[0];

    setFile(selectedFile);

    if (selectedFile.type.startsWith("image/")) {
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      setPreview("");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
    } else {
      let data = new FormData();
      data.append("file", file);

      const result = await uploadFile(data);

      if (result.status === 200) {
        alert("File uploaded successfully");
        setFile(null);
        setPreview("");
        getFiles();
      }
    }
  };

  const handleDelete = async (id) => {
    const result = await deleteFile(id);

    if (result.status === 200) {
      alert("File deleted successfully");
      getFiles();
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          File Upload Manager
        </h2>

        <Card className="mb-8">
          <Label value="Choose File" />

          <FileInput onChange={handleChange} />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-40 h-40 object-cover"
            />
          )}

          <Button
            onClick={handleUpload}
            className="bg-green-600 ml-20 h-10 w-20 p-2"
          >
            Upload 
          </Button>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold mb-4">Uploaded Files</h3>

          <div className="overflow-x-auto">
            <table className="w-full mt-30">
              <thead>
                <tr>
                  <th className="px-6 py-4">File Name</th>
                 
                  <th className="px-6 py-4">File Type</th>
                  <th className="px-6 py-4">Size</th>
                  <th className="px-6 py-4">Upload Date</th>
                </tr>
              </thead>

              <tbody>
                {files.map((item) => (
                  <tr key={item._id} className="bg-white ">
                    <td className="px-6 py-4">{item.fileName}</td>

                    

                    <td className="px-6 py-4">{item.fileType}</td>

                    <td className="px-6 py-4">{item.size} bytes</td>

                    <td className="px-6 py-4">
                      {new Date(item.uploadDate).toLocaleDateString()}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex gap-4">
                        <Button
                        size="xs"
                        className="bg-red-500 p-2"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </Button>
                      <Button
                        size="xs"
                        className="bg-blue-500 p-2"
                        
                      >
                        Download
                      </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Home;
