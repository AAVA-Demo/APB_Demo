(function(){
'use strict';
angular.module('creditCardApp.cardManagement')
.factory('UserProfileFactory',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var mockProfile={
userId:'u1',
cards:['c1','c2','c3'],
primaryCardId:'c1',
totalCards:3
};
return{
getUserCardProfile:function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockProfile);
},400);
return deferred.promise;
}
};
}]);
})();