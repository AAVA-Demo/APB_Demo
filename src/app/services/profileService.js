(function(){
'use strict';
angular.module('creditCardApp')
.service('profileService',['$http','$rootScope',function($http,$rootScope){
var self=this;
self.getProfile=function(){
return $http.get($rootScope.apiBaseUrl+'/user/profile').then(function(response){
return response.data;
});
};
}]);
})();