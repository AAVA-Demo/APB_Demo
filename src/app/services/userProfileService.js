(function(){
'use strict';
angular.module('creditCardApp').service('userProfileService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var self=this;
self.getUserCards=function(userId){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/api/users/'+userId+'/cards',{timeout:3000}).then(function(response){
if(response.data){
deferred.resolve(response.data);
}else{
deferred.reject('No user cards');
}
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);})();