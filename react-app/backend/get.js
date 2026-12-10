async function main (){
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    console.log(data);
}
main().catch(console.error);


//post method

//dta sent from the client to server 
const body = {
    title:'foo',
    body:'bar',
    userID:'1',
}
 async function main(){
    const reponse = await fetch ('http://jsonplaceholder.typicode.com/posts',{
        method:'POST',
        headers:{
            'user-Agent':'undici-stream-example',
            'Constent-Type':'application.json',
        },
        body:JSON.stringify(body),
    });
    const data = await response.json();
    console.log(data);
 

}
main().catch(console.error);