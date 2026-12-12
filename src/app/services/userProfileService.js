(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','AuthService','$q',function($http,AuthService,$q){
var self=this;
self.getUserProfile=function(userId){
var config={headers:{'Authorization':'Bearer '+AuthService.getToken()}};
return $http.get('/api/user/profile?userId='+userId,config).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();