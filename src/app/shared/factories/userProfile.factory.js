(function(){
'use strict';
angular.module('creditCardApp').factory('UserProfileFactory',['$http','$q',function($http,$q){
const API_BASE='/api/users/profile';
return{
getProfile:function(){
return $http.get(API_BASE).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
};
}]);
})();