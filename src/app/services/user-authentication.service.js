(function(){
'use strict';
angular.module('creditCardApp').service('UserAuthenticationService',['$http','$q',function($http,$q){
var vm=this;
vm.authenticate=function(){
var deferred=$q.defer();
$http.post('/api/auth/validate',{},{headers:{'Authorization':'Bearer '+sessionStorage.getItem('authToken')}})
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();