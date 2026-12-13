(function(){
'use strict';
angular.module('creditCardApp')
.service('userProfileService',['$http','authService',function($http,authService){
var self=this;
var currentUser=null;
self.getUserProfile=function(){
if(currentUser){
return Promise.resolve(currentUser);
}
return $http.get('/api/user/profile').then(function(response){
currentUser=response.data;
return currentUser;
}).catch(function(error){
throw new Error('Failed to fetch user profile: '+error.message);
});
};
self.getUserId=function(){
if(currentUser){
return currentUser.userId;
}
return null;
};
}]);
})();