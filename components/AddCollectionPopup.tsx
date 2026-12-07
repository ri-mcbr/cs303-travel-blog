// written by Chasen

"use client"

const textStyle = "text-neutral-900"

export default function AddCollectionPopup() {

    return (
        <form
            //onSubmit={() => createNewPopup()}
            className="flex flex-col w-lg rounded-sm bg-taupe-100 border-2 border-taupe-400 gap-2 p-2"
        >
            <p className="text-sm text-mauve-500">Create new collection</p>

            <label className={textStyle}>
                Collection name
                <input required type="text" name="name" className="block w-full rounded border"/>
            </label>

            <div className="flex flex-row justify-between">

                <label className={textStyle}>
                    Color
                    <input type="color" name="color" defaultValue="#0000ff"/>
                </label>

                <button type="submit" className="rounded-sm bg-mauve-500 hover:bg-mauve-400 text-taupe-100 px-2 cursor-pointer">Save</button>

            </div>
        </form>
    )
}