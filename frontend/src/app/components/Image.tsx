/* eslint-disable */
import React, { useEffect, useState } from 'react';
// import { useSelector } from 'react-redux';
// import { App_url } from '../../utils/constants/static';

interface ImagesProps {
  type?: string;
  src: string;
  alt?: string;
  className?: string;
  imageClassName?: string;
  width?: number;
  height?: number;
  auth?: boolean;
}

const Images: React.FC<ImagesProps> = (props) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    const img = new Image();
    if (!props.auth || window.location.hostname !== 'localhost') {
      img.src = props.src;

      img.onload = () => {
        setImageSrc(img.src);
      };
    }
    //  else if (access_token && window.location.hostname === 'localhost') {
    //   fetchData();
    // }
    return () => {
      img.src = '';
    };
  }, [props.src]);
  const ImagePreview = () =>{
    return(
      <picture className={`picture-opacity-1 ${props.imageClassName}`}>
        {imageSrc && <source type={props.type} srcSet={imageSrc} />}
        {imageSrc && (
          <img
            src={imageSrc}
            alt={props.alt}
            loading="eager"
            className={props.className}
            width={props.width}
            height={props.height}
          />
        )}
      </picture>
    )
  }
  return (
    ImagePreview()
  );
}

export default Images;
