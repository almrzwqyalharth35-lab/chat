// الكود الفعلي الذي يربط زر جوجل بالفايربيس لجلب الصورة الحقيقية
auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).then((result) => {
    currentUser.name = result.user.displayName;
    currentUser.avatar = result.user.photoURL; // هذه هي صورة جوجل الحقيقية!
    
    // كود تحويل الشاشة وتحديث البيانات...
});