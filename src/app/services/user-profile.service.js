(function(){
'use strict';
angular.module('creditCardApp').factory('UserProfileService',['$http','$q',function($http,$q){
const API_BASE='/api';
return{
getUserCardAssociations:function(userId){
const deferred=$q.defer();
$http.get(`${API_BASE}/users/${userId}/cards`).then(function(response){
deferred.resolve(response.data.cardIds||[]);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();