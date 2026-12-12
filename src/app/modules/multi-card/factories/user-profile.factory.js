(function(){
'use strict';
angular.module('multiCardModule').factory('UserProfileFactory',UserProfileFactory);
UserProfileFactory.$inject=['$http','$q','API_ENDPOINTS','AuthService'];
function UserProfileFactory($http,$q,API_ENDPOINTS,AuthService){
const mockProfile={userId:'user123',name:'John Doe',email:'john.doe@example.com',cardIds:['cc001','cc002','cc003']};
return{getUserProfile:function(userId){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockProfile));
},200);
return deferred.promise;
}};
}
})();