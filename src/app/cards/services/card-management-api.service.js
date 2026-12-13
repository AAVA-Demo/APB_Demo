(function(){
'use strict';
angular.module('multiCardModule').service('CardManagementApiService',['$http','$q','UserProfileService',function($http,$q,UserProfileService){
var self=this;
self.fetchUserCards=function(){
return UserProfileService.getUserId().then(function(userId){
return $http.get('/api/users/'+userId+'/cards').then(function(response){
return response.data||[];
},function(error){
return $q.reject(error);
});
});
};
}]);
})();