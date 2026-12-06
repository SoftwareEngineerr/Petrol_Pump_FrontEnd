import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, Grid, Input } from '@mui/material';
import { DeleteOutlined, DriveFolderUploadOutlined } from '@mui/icons-material';
import { useTheme } from '@emotion/react';
import { ShowLoader } from '../../redux/actions/loader';
import axios from 'axios';

const Fileimage = (props) => {
  const style = useTheme().palette.Components.uploadimage;
  const dispatch = useDispatch();
  const url = useSelector((state) => state.Api.Imagelink);
  const theme = useTheme().palette;

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [buttonVisible, setButtonVisible] = useState(true);
  const [imageLink, setImageLink] = useState('');

  const handleFileChange = async (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles(files);

    // Generate previews
    const previews = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.readAsDataURL(file);
          })
      )
    );
    setPreviewImages(previews);
    setButtonVisible(false);

    // Automatically upload
    await handleUpload(files);
  };

 const handleUpload = async (files) => {
  if (!files || files.length === 0) return;

  try {
    const formData = new FormData();
    files.forEach((file) => formData.append('image', file)); 
    formData.append('folderName', 'sami');

    const userToken = JSON.parse(sessionStorage.getItem('User_Data'))?.token;

    dispatch(ShowLoader('1'));
    const res = await axios.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${userToken}`,
      },
    });

    dispatch(ShowLoader('0'));

    if (res.status === 200 && res.data.success) {
      const link = res.data.link; // full link
      setImageLink(link);
      document.getElementById('demo').value = link;

      // Extract only /brsrn/filename
      const urlObj = new URL(link);
      const pathParts = urlObj.pathname.split('/'); // ['', 'Public', 'brsrn', 'filename']
      const mainLink = `${pathParts[2]}/${pathParts[3]}`; // brsrn/filename

      // Send correct string to parent
      if (props.GetSelectedValue) {
        console.log([mainLink, props.name])
        props.GetSelectedValue([mainLink, props.name]);
      }
    }
  } catch (error) {
    dispatch(ShowLoader('0'));
    console.error('Error uploading image:', error);
  }
};


  const handleDelete = (index) => {
    const newPreviewImages = [...previewImages];
    newPreviewImages.splice(index, 1);
    setPreviewImages(newPreviewImages);

    const newSelectedFiles = [...selectedFiles];
    newSelectedFiles.splice(index, 1);
    setSelectedFiles(newSelectedFiles);

    setImageLink('');
    setButtonVisible(true);
  };

  const dummyOnchange = () => {};

  return (
    <>
      <Grid container>
        <Grid item lg={2}>
          <Box sx={{ display: buttonVisible ? 'block' : 'none' }}>
            <Box sx={{...style.mainimageContainer,color: theme.secondary.main, background: theme.secondary.light }}>
              <Input
                type="file"
                name={props.name}
                sx={style.file}
                onChange={handleFileChange}
              />
              <DriveFolderUploadOutlined sx={{marginTop: "18px"}} />
              <input
                type="text"
                name={props.name}
                id="demo"
                value={imageLink}
                onChange={dummyOnchange}
                required={props.required}
              />
            </Box>
          </Box>
        </Grid>
      </Grid>

      <Box id="imageContainer">
        {previewImages.map((image, index) => (
          <Box key={index} sx={style.imagePreviewmain}>
            <a href={imageLink} target="_blank" rel="noopener noreferrer">
              <Box sx={style.imagePreviewContainer}>
                <Box
                  component="img"
                  src={image}
                  alt={`Preview ${index}`}
                  sx={style.previewImage}
                />
              </Box>
            </a>
            <Button
              variant="contained"
              sx={style.button}
              color="primary"
              type="button"
              onClick={() => handleDelete(index)}
            >
              <DeleteOutlined />
            </Button>
          </Box>
        ))}
      </Box>
    </>
  );
};

export default Fileimage;
