(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
var self=this;
self.getUserProfile=function(){
return $http.get('/api/user/profile').then(function(response){
return response.data;});};
self.getCardIds=function(){
return self.getUserProfile().then(function(profile){
return profile.cardIds||[];});};
}]);
})();