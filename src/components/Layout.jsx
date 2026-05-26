function Layout({children})
{

    //minimum height is full screen height
    //flexbox layout where elements are stacked vertically
    
    return(
        <div className="
            min-h-screen
            bg-white
            px-6
            py-8
            flex
            flex-col
        ">
            {children}
        </div>
    );
}
export default Layout;