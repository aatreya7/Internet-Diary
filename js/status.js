function status(code) {
    if (code == 200) {
        return "OK Website Loaded";
    } 
    else if (code == 301) {
        return "Moved Permanently";
    } 
    else if (code == 401) {
        return "Unauthorized";
    } 
    else if (code == 403) {
        return "Forbidden";
    } 
    else if (code == 404) {
        return "Page Not Found ";
    } 
}

let codes = [200, 301, 401, 403, 404];
for (let code of codes) {
    console.log(`${code} : ${status(code)}`);
    
}