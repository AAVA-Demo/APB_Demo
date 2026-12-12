(function(){
'use strict';
angular.module('creditCardApp')
.service('userProfileService',['$http','$q','$rootScope',function($http,$q,$rootScope){
var self=this;
var cachedProfile=null;
self.getProfile=function(){
if(cachedProfile){
return $q.resolve(cachedProfile);
}
return $http.get($rootScope.apiBaseUrl+'/user/profile').then(function(response){
cachedProfile=response.data;
return cachedProfile;
});
};
}]);
})();