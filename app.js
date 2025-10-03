async function fetchData(userId){
    try { 
          console.log("fetching data:", userId)

        const response = await fetch ("https://jsonplaceholder.typicode.com/posts?_embed=comments&_expand=user");
        console.log(response);
        
        if (!response.ok){
           throw new Error ('HTTP error! status:${response.status}');
        }

        const data = await response.json()
         return data;

    } catch (error) {
        console.log("error while fetching data", Error)
        return null;
    }
}
 async function displayAllUser(){
    const user = await fetchData();
    
    if(user.length > 0){
        user.forEach(user=>{
            console.log("user Id",user.id);
            console.log("user name",user.name);
            console.log("comments",user.comments);
        });
    } else{
        console.log("User not found")
    }
 }
 displayAllUser();