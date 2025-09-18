import React, { useEffect, useState } from 'react';
import Header from '../Components/Header';
import { Link } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { RiImageAddFill } from "react-icons/ri";
import { UploadBookAPI } from '../../services/allAPI';




function Profile() {
  const [showCard, setShowCard] = useState(false);;
  const [bookDetails, setBookDetails] = useState({
    title: "", author: "", noofpages: "", imageUrl: "", price: "", dprice: "", abstract: "", publiser: "", language: "", isbn: "", category: "",
    UploadedImages: []

  })
  console.log(bookDetails);
  const [preview,setPreview]=useState("")
  //hold list of image
  const [previewList,setPreviewList]=useState([])
  const [token,setToken]=useState("")
    const handleClick = () => {
    setShowCard(true); // when button clicked, show design
  };
  const handleReset =()=>{
 setBookDetails({ title: "", author: "", noofpages: "", imageUrl: "", price: "", dprice: "", abstract: "", publiser: "", language: "", isbn: "", category: "",
    UploadedImages: []})
    setPreview("")
    setPreviewList([])
  }
  const handleAddBook=async()=>
  {
    //get values from hthe state using destructing
    const {title, author, noofpages, imageUrl, price, dprice, abstract, publiser, language, isbn, category,
    UploadedImages}= bookDetails
    //create request header,include token also
if(!title || !author || !noofpages || !imageUrl || !price || !dprice || !abstract || !publiser || !language ||!isbn ||!category ||
    UploadedImages===0)
    {
   alert("pls fill the form")
    }
    else{
      // add api
      const reqHeader={
        Authorization :`Bearer ${token}`
      }
const reqBody = new FormData();
  reqBody.append("title", title);
  reqBody.append("author", author);
  reqBody.append("noofpages", noofpages);
  reqBody.append("price", price);
  reqBody.append("dprice", dprice);
  reqBody.append("abstract", abstract);
  reqBody.append("publiser", publiser);
  reqBody.append("language", language);
  reqBody.append("isbn", isbn);
  reqBody.append("category", category);

  // ✅ Important: match backend multer config
  UploadedImages.forEach((file) => {
    reqBody.append("UploadedImages", file); // <-- use the exact field name your backend expects
  });
      try{
const result= await UploadBookAPI(reqBody,reqHeader)
console.log(result);
if(result.status==200){
alert("submitted successfull...")

handleReset()
}
else{
  alert("book already exixting")
}
handleReset()


      }
      catch(err){
        console.log(err);
        

      }


    }

  }
  const handleUpload = (e) => {
    //image value
    console.log(e.target.files[0]);
    //to hold 3 images
    let imgArray=bookDetails.UploadedImages
    imgArray.push(e.target.files[0])
    console.log(imgArray);
    setBookDetails({...bookDetails,UploadedImages:imgArray})
    //object to url conversion
    const url =URL.createObjectURL(e.target.files[0])
    console.log(url);
    setPreview(url)
    let imgListArray=previewList
    imgListArray.push(url)
    setPreviewList(imgListArray)
   

    
    

  }
  useEffect(()=>{
   setToken(sessionStorage.getItem("token")) 
  },[token])
  console.log(token);
  


  return (
    <div>
      <Header />

      {/* Profile Section */}
      <div style={styles.profileContainer}>
        {/* Profile Image */}
        <div style={styles.imageContainer}>
          <img
            src="https://via.placeholder.com/150" // Replace with uploaded image path
            alt="Profile"
            style={styles.profileImage}
          />
        </div>

        {/* Name */}
        <h2 style={styles.name}>
          Amritha Luminar <span style={styles.verified}>✔</span>
        </h2>

        {/* Bio + Edit Button */}
        <div style={styles.bioSection}>
          <p style={styles.bio}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Laborum dignissimos nam voluptas, architecto totam voluptatem
            qui consequatur explicabo asperiores illum dolorem non sequi
            ipsam vero! Dolore cum aliquid amet recusandae?
          </p>
          <Link to='/Editprofile' style={{ textDecoration: "none" }}>
            <button style={styles.editButton}>
              <FaEdit style={{ marginRight: '5px' }} /> Edit
            </button>
          </Link>
        </div>
      </div>
     <div className="p-4">
      {/* Button */}
      {!showCard && (
        <button
          onClick={handleClick}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Show Book status
        </button>
      )}

      {/* Card Design */}
      {showCard && (
        <div className="flex justify-between items-center bg-gray-200 p-4 rounded-lg shadow-md mt-4">
          <div>
            <h2 className="font-bold">title</h2>
            <p className="text-gray-700">author</p>
            <p className="text-blue-600">$ dprice</p>
            <p className="text-gray-600">abstract</p>
            <span className="text-red-600 font-bold border border-red-600 px-2 py-1 rounded-full">
              SOLD
            </span>
          </div>

          {/* Right side image + delete */}
          <div className="flex flex-col items-end">
            <img
              src="no-image.png"
              alt="no image"
              className="w-20 h-20 object-cover"
            />
            <button className="mt-2 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">
              Delete
            </button>
            <div className='flex justify-center item-center flex-col'>
              <img src="https://cdn-icons-png.flaticon.com/512/5143/5143938.png" alt="" width={'50px'} />
              <p>no book yet added</p>
            </div>
          </div>
        </div>
      )}
    </div>

      {/* Book Details Section */}
      <div style={styles.bookDetailsContainer}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Book Details</h2>
        <div style={styles.formLayout}>
          <div style={styles.leftForm}>
            <input value={bookDetails.title} onChange={(e) => setBookDetails({ ...bookDetails, title: e.target.value })} type="text" placeholder="Title" style={styles.input} />
            <input  value={bookDetails.author} onChange={(e) => setBookDetails({ ...bookDetails, author: e.target.value })} type="text" placeholder="Author" style={styles.input} />
            <input  value={bookDetails.noofpages} onChange={(e) => setBookDetails({ ...bookDetails, noofpages: e.target.value })} type="text" placeholder="No of Pages" style={styles.input} />
            <input  value={bookDetails.imageUrl} onChange={(e) => setBookDetails({ ...bookDetails, imageUrl: e.target.value })} type="text" placeholder="Image URL" style={styles.input} />
            <input  value={bookDetails.price} onChange={(e) => setBookDetails({ ...bookDetails, price: e.target.value })} type="text" placeholder="Price" style={styles.input} />
            <input  value={bookDetails.dprice} onChange={(e) => setBookDetails({ ...bookDetails, dprice: e.target.value })} type="text" placeholder="Discount Price" style={styles.input} />
            <textarea  value={bookDetails.abstract} onChange={(e) => setBookDetails({ ...bookDetails, abstract: e.target.value })} placeholder="Abstract" style={styles.textarea}></textarea>
          </div>
          <div style={styles.rightForm}>
            <input  value={bookDetails.publiser} onChange={(e) => setBookDetails({ ...bookDetails, publiser: e.target.value })} type="text" placeholder="Publisher" style={styles.input} />
            <input  value={bookDetails.language} onChange={(e) => setBookDetails({ ...bookDetails, language: e.target.value })} type="text" placeholder="Language" style={styles.input} />
            <input  value={bookDetails.isbn} onChange={(e) => setBookDetails({ ...bookDetails, isbn: e.target.value })} type="text" placeholder="ISBN" style={styles.input} />
            <input  value={bookDetails.category} onChange={(e) => setBookDetails({ ...bookDetails, category: e.target.value })} type="text" placeholder="Category" style={styles.input} />
            <div className="mb-3 flex justify-center items-center w-full mt-10">
              <label htmlFor="imagefile" className="cursor-pointer">
                {/* Hidden file input */}
                <input  
                  id="imagefile"
                  type="file"
                  style={{ display: "none" }}
               onChange={(e)=>handleUpload(e)} />

                {/* Upload image button */}
                <img
                  src={preview? preview:"https://media.istockphoto.com/id/1021471354/vector/image-upload-icon.jpg?s=612x612&w=0&k=20&c=TBKGW7vES1EtPcaxIvCAKxXL0W9EGd5FPBWHhtC2kFg="}
                  alt="Upload"
                  className="w-24 h-24 object-contain"
                />
              </label>
              
            </div>
            <div className="flex justify-center items-center">
  {
    preview && 
    <div>

  {
    previewList?.map(item=>(
     <img
    src={item}
    alt="Dummy Book"
    className="w-32 h-32 object-cover rounded-md"
  /> 
    ))
  }
  {
    previewList ?.length<3 && 
      <label htmlFor="imagefile" className="cursor-pointer ml-4">
    <input
      id="imagefile"
      type="file"
      style={{ display: "none" }}
    />
    <RiImageAddFill className="text-2xl text-blue-600" />
  </label>
  }


    </div>
  }
</div>

            

          </div>
          
        </div>

        <div style={styles.buttonRow}>
          <button onClick={handleReset} style={styles.resetButton}>Reset</button>
          <button onClick={handleAddBook} style={styles.submitButton}>Submit</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  profileContainer: {
    textAlign: 'center',
    padding: '150px',
  },
  imageContainer: {
    display: 'inline-block',
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '3px solid #ccc',
    marginBottom: '20px',
    cursor: 'pointer',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  name: {
    fontSize: '24px',
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginBottom: '10px',
  },
  verified: {
    color: '#1DA1F2',
    fontSize: '18px',
  },
  bioSection: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: '15px',
    maxWidth: '800px',
    margin: '0 auto',
    flexWrap: 'wrap',
  },
  bio: {
    fontSize: '16px',
    color: '#555',
    maxWidth: '600px',
    lineHeight: '1.5',
    textAlign: 'justify',
  },
  editButton: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'white',
    border: '2px solid #1DA1F2',
    color: '#1DA1F2',
    padding: '8px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },

  // Book Details Styles
  bookDetailsContainer: {
    backgroundColor: '#f0f0f5',
    padding: '30px',
    borderRadius: '8px',
    maxWidth: '1000px',
    margin: '40px auto',
  },
  formLayout: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  leftForm: {
    flex: '1',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  rightForm: {
    flex: '1',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    alignItems: 'center',
  },
  input: {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    width: '100%',
  },
  textarea: {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    width: '100%',
    minHeight: '80px',
  },
  uploadIcon: {
    fontSize: '60px',
    color: '#007bff',
    marginTop: '20px',
  },
  buttonRow: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '20px',
    gap: '10px',
  },
  resetButton: {
    backgroundColor: 'orange',
    border: 'none',
    color: 'white',
    padding: '8px 15px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  submitButton: {
    backgroundColor: 'green',
    border: 'none',
    color: 'white',
    padding: '8px 15px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default Profile;
