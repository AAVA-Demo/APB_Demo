(function(){
'use strict';
angular.module('creditCardApp')
.service('ProfileService',['$http','$q',function($http,$q){
const self=this;
self.getUserProfile=function(){
return $http.get('/api/user/profile').then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching user profile:',error);
return $q.reject(error);
});
};
self.getUserCards=function(){
return $http.get('/api/user/cards').then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching user cards:',error);
return $q.reject(error);
});
};
}]);
})();