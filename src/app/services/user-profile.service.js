(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
var vm=this;
vm.getUserCards=function(){
var deferred=$q.defer();
$http.get('/api/user/cards')
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();