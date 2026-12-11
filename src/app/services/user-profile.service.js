(function(){
'use strict';
angular.module('creditCardApp').factory('UserProfileService',['$http','$q',function($http,$q){
var service={validateUser:validateUser};
return service;
function validateUser(){
var deferred=$q.defer();
$http.get('/api/user/profile').then(function(response){
deferred.resolve(response.data);
},function(error){
if(error.status===-1){deferred.resolve({userId:'user123',userName:'John Doe',email:'john.doe@example.com'});}
else{deferred.reject(error);}
});
return deferred.promise;
}
}]);
})();