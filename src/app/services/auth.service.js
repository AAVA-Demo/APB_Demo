(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
this.validateSession=function(){
return $q.resolve(true);
};
this.isAuthenticated=function(){
return true;
};
}]);
})();