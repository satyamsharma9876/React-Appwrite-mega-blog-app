import React,{useCallback} from 'react'
import {useForm} from 'react-hook-form'
import {Button, Input, Select, RTE} from '../index'
import appwriteService from "../../appwrite/config"
import {useNavigate} from 'react-router-dom'
import {useSelector} from 'react-redux'

function PostForm({post}) {// ye react component Create post + Edit post dono handle karta h
    const {register, handleSubmit, watch, setValue, control, getValues} = useForm({//registr=>Normal inputs connect karne ke liye, watch=>Live input changes track karega, setValue=>Programmatically field update,control=>Custom components (RTE),getvalues=>Current form values fetch
        defaultValues: {
            title: post?.title || '',
            slug: post?.$id || "",
            content: post?.content || '',
            status: post?.status || 'active',
        },
    })

    const navigate = useNavigate()//for Page redirect
    const userData = useSelector(state => state.auth.userData)//why neede , Naya post kis user ka hai ye save karna hota h

    const submit = async (data) => {//{title,slug,content,status,image}
        console.log(post);
        
        if(post){//post form data se nahi aa raha Ye usually component props ya route loader se aata h
            
          const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null // agr user new img upload krta h to upload it
         
          if(file){
            appwriteService.deleteFile(post.featuredImage)// b/c Appwrite storage me har upload ek new file hota h to naya upload hone k baad old vala del krdo
          }
          const dbPost = await appwriteService.updatePost(post.$id, {
          ...data,// all updated fields,ye sbhi datas user form deta h
          featuredImage: file ? file.$id : undefined,
          })
            if(dbPost) {
                navigate(`/post/${dbPost.$id}`)//User updated post page pe redirect
            }
        } else {
            const file = await appwriteService.uploadFile(data.image[0]);
            if(file){

                const fileId = file.$id// jaise mongoDB me har cheez underscore id hoti h vaise hi Appwrite me $id
                data.featuredImage = fileId// Image id save
                const dbPost = await appwriteService.createPost({
                    ...data,
                    userid: userData.$id,// userId: Batata hai post owner kaun h
                })

                if(dbPost){
                    navigate(`/post/${dbPost.$id}`)
                }
            }
        }
    }
    //why callabck, Function ko har render pe dobara create hone se bachana, if not use callback fn then Har render pe new function
    const slugTransform = useCallback((value) => {//ye ek fn bana rha h jo Title i.e value ko slug me convert krega
        if(value && typeof value === 'string') 
        return value.trim()//Start/end spaces remove
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")//.replace(/[^\w\s-]/g, "")
        .replace(/\s/g, '-')

        return '';
    } ,[]);
// fun defined by callbak then fun use by useEffect + watch
//useEffect function define nahi karta,Ye code execute karta h,Side effects run karta hai
//initial render (first time component load) par useEffect dependency change ke bina bhi ek baar run hota h
    React.useEffect(() => {//Component render hone ke baad ye effect run hoga
        const subscription = watch((value, {name}) => {// watch is React Hook Form ka live listener,Ye continuously dekhta hai:Kaunsa field change hua
            if(name === 'title'){
                setValue('slug', slugTransform(value.title), {shouldValidate: true});
            }//slug=>Kaunsa field update karna h, slugTransform(value.title)=>Title ko slug me convert kro,or last mtlb Slug field validation bhi run karo
        });

        return () => {
            subscription.unsubscribe();//Component unmount (means Jab component screen se remove hota h) hone par watcher remove karo means PostForm remove kro, means jb 
        }
    }, [watch, slugTransform, setValue]);
 

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}//...register("title" =>Title field form ka part hai, required: true=> User must fill title
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {//Jab user slug manually edit kare to Real-time transform
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"//Featured image upload
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}//New post:Image required
                />
                {post && (                   
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}//post.featuredImage=>Old image id
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}// post status selection
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
//Full Flow:
// User enters title
//      ↓
// Slug auto-generated
//      ↓
// Content added
//      ↓
// Image uploaded
//      ↓
// Status selected
//      ↓
// Submit
//      ↓
// handleSubmit
//      ↓
// submit(data)        
  );
}
export default PostForm
