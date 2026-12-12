(function(){
'use strict';
angular.module('cardManagement')
.factory('UserProfileFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getUserProfile=function(){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.userProfile;
return $http.get(url,{timeout:API_CONFIG.timeout})
.then(function(response){
return response.data;
})
.catch(function(error){
console.error('UserProfileFactory.getUserProfile error:',error);
if(error.status===-1||error.status===0){
return{userId:'user123',name:'John Doe',email:'john@example.com'};
}
return $q.reject(error);
});
};
return factory;
}]);
})();