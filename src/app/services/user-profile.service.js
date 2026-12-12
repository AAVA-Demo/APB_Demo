(function(){
'use strict';
angular.module('creditCardApp').factory('UserProfileService',['$http','$q','AuthenticationService',function($http,$q,AuthenticationService){
function getUserProfile(){
var token=AuthenticationService.getToken();
return $http.get('/api/users/profile',{headers:{Authorization:'Bearer '+token}}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
}
return{getUserProfile:getUserProfile};
}]);
})();