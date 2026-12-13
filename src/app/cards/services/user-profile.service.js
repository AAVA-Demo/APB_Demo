(function(){
'use strict';
angular.module('multiCardModule').service('UserProfileService',['$http','$q',function($http,$q){
var self=this;
var cachedUserId=null;
self.getUserId=function(){
if(cachedUserId){return $q.resolve(cachedUserId);}
return $http.get('/api/user/profile').then(function(response){
cachedUserId=response.data.userId||'default-user';
return cachedUserId;
},function(error){
return $q.resolve('default-user');
});
};
}]);
})();