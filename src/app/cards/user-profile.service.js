(function(){
'use strict';
angular.module('cardManagementModule').service('UserProfileService',['$window',function($window){
const self=this;
self.getUserId=function(){
return $window.localStorage.getItem('userId')||'USER001';
};
self.getUserProfile=function(){
return{userId:self.getUserId(),name:'Test User',email:'test@example.com'};
};
}]);
})();