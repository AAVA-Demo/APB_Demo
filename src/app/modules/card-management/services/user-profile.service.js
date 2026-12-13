(function(){
'use strict';
angular.module('cardManagement').service('UserProfileService',['$http','$q',function($http,$q){
var API_BASE='/api/user/profile';
this.getProfile=function(){
return $http.get(API_BASE).then(function(response){
return response.data;
},function(error){
console.error('Error fetching user profile:',error);
return $q.reject(error);
});
};
}]);
})();