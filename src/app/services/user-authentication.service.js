(function(){
'use strict';
angular.module('creditCardApp').service('UserAuthenticationService',['$http','$q',function($http,$q){
var self=this;
self.isAuthenticated=false;
self.userToken=null;
self.authenticate=function(){
var deferred=$q.defer();
self.userToken='mock-token-'+Date.now();
self.isAuthenticated=true;
deferred.resolve({success:true,token:self.userToken});
return deferred.promise;
};
self.getToken=function(){
return self.userToken;
};
self.isUserAuthenticated=function(){
return self.isAuthenticated;
};
}]);
})();