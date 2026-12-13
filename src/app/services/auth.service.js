(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$q',function($http,$q){
this.validateUser=function(){
return $q.resolve('user123');
};
}]);
})();