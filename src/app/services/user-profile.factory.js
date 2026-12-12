(function(){
'use strict';
angular.module('creditCardApp').factory('UserProfileFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.getUserProfile=function(userId){
var token=AuthService.getToken();
return $http({
method:'GET',
url:'/api/user/profile',
headers:{'Authorization':'Bearer '+token},
params:{userId:userId}
}).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();