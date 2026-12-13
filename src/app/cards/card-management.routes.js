(function(){
'use strict';
angular.module('creditCardApp')
.config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/cards',{
templateUrl:'src/app/cards/card-list.view.html',
controller:'CardManagementController',
controllerAs:'vm'
})
.when('/cards/:cardId',{
templateUrl:'src/app/cards/card-details.view.html',
controller:'CardManagementController',
controllerAs:'vm'
});
}]);
})();