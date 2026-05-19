import React from 'react'
import {Editor} from '@tinymce/tinymce-react'//Ready-made rich text editor
import {Controller} from 'react-hook-form'//React Hook Form ka wrapper why needed: TinyMCE normal input nahi h so register() directly kaam nahi karega
// or TinyMCE form ke saath properly sync nahi hoga

//Ye component RTE (Rich Text Editor) hai, its main purpose is Blog content ko advanced editing ke saath manage karna

export default function RTE({name, control, label, defaultValue =""}) {//name is Form field ka naam, control=>useForm() se aata hai, label=>Editor ke upar label, def val=>Initial content
  return (
    <div className='w-full'>
      {label && <label className ="inline-block mb-1 pl-1">{label}</label>}

      <Controller
      name={name || "content"}// if name nhi h to content
      control={control}//Parent knows editor content too or "Ye editor bhi mere form system ka part hai"
      render={({field: {onChange}}) => (//Editor content change hote hi form state update karega
        <Editor
        apiKey='gptwoi3pdpywa00rlm5xbygvlkje9uhh6y5yd8hcixn7wavn'
         initialValue={defaultValue}
         init={{
         height: 500,
         menubar: true,//Top menu visible
         plugins:[// Plugins = extra features/modules
                "image",// now u can insert image in editor
                "advlist",
                "autolink",
                "lists",//Bullet/number list
                "link",//Hyperlink add
                "image",
                "charmap",
                "preview",//User final content preview kar sakta hai.
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",//HTML source code view
                "fullscreen",//Full screen editing
                "insertdatetime",
                "media",
                "table",
                "code",
                "help",
                "wordcount",
                "anchor",
         ],
         toolbar:
            "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
            content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"

        }}
        onEditorChange={onChange}//User kuch likhe in editor: Form state update
        />
  )}
    />  

    </div>
  )
}


//🔥 Full visualization:
// User types in editor
//       ↓
// TinyMCE content changes
//       ↓
// onEditorChange(newContent)
//       ↓
// Controller catches it
//       ↓
// React Hook Form updates state
//       ↓
// Form submit
//       ↓
// Backend gets content

