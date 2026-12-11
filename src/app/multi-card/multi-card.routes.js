(function(){
'use strict';
angular.module('multiCard.module').config(['$routeProvider',function($routeProvider){
$routeProvider.when('/multi-card',{
templateUrl:'src/app/multi-card/views/multi-card.html',
controller:'MultiCardController',
controllerAs:'vm'
});
}]);
})();