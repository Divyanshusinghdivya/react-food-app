const Contact = () => {
    return (
        <div className="mt-4 ml-4 bg-gray-200">
            <h1 className="font-bold 2xl">This is contact us page</h1>
            <form>
                <input type="text"  className="p-2 m-4 bg-white" placeholder="Name"></input>
                <button className="border-black p-2 m-2 bg-gray-100 rounded-lg">Submit</button>
            </form>
        </div>
    )
}

export default Contact;