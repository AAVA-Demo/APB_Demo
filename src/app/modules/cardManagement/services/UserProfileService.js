(function(){
'use strict';
angular.module('cardManagementModule').service('UserProfileService',['$http','$q','AuthService',function($http,$q,AuthService){
var vm=this;
vm.getUserProfile=function(){
var deferred=$q.defer();
$http({
method:'GET',
url:'/api/user/profile',
headers:AuthService.getAuthHeaders()
}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();