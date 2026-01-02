self.addEventListener("install",e=>{
e.waitUntil(
caches.open("fayoud-v1").then(c=>c.addAll(["./"]))
);
});