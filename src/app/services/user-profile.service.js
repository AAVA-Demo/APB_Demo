(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
this.getUserProfile=function(userId){
const token=AuthService.getToken();
return $http({method:'GET',url:`${API_CONFIG.baseUrl}/users/${userId}/profile`,headers:{'Authorization':`Bearer ${token}`},timeout:API_CONFIG.timeout}).then(response=>{
if(response.data){
return response.data;
}
return $q.reject('No profile data');
}).catch(error=>{
console.error('Error fetching user profile:',error);
return $q.reject(error);
});
};
}]);
})();