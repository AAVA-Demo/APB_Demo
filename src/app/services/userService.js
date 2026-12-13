(function(){
'use strict';
angular.module('creditCardApp').factory('userService',['$http','$q',function($http,$q){
var mockUser={userId:'USER123',name:'John Doe',email:'john.doe@example.com',cardIds:['CARD1','CARD2','CARD3']};
function getCurrentUser(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockUser);
},200);
return deferred.promise;
}
return{getCurrentUser:getCurrentUser};
}]);
})();