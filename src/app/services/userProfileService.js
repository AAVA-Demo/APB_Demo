(function(){
'use strict';
angular.module('creditCardApp').service('userProfileService',['$http','$q','API_BASE_URL','authService',function($http,$q,API_BASE_URL,authService){
const self=this;
self.getUserCardAssociations=function(){
const token=authService.getToken();
return $http.get(`${API_BASE_URL}/user/cards`,{headers:{Authorization:`Bearer ${token}`}}).then(res=>res.data).catch(err=>{console.error('Failed to fetch user card associations',err);return $q.reject(err);});
};
}]);
})();