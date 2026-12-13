(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$window',function($http,$window){
this.getUserId=function(){
return'user123';
};
this.getUserProfile=function(){
return{userId:'user123',name:'John Doe',email:'john@example.com'};
};
}]);
})();