(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var currentUser=null;
this.validateUser=function(){
var token=sessionStorage.getItem('authToken');
if(token){
currentUser={userId:'user123',token:token};
return $q.resolve(currentUser);
}
return $q.reject({message:'User not authenticated'});
};
this.getCurrentUser=function(){
return currentUser;
};
this.login=function(credentials){
var deferred=$q.defer();
sessionStorage.setItem('authToken','mock-jwt-token');
currentUser={userId:'user123',token:'mock-jwt-token'};
deferred.resolve(currentUser);
return deferred.promise;
};
this.logout=function(){
sessionStorage.removeItem('authToken');
currentUser=null;
};
}]);
})();