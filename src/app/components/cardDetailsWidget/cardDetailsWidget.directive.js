(function() {
'use strict';
angular.module('creditCardApp')
.directive('cardDetailsWidget', [function() {
return {
restrict: 'E',
scope: {
card: '=',
usage: '='
},
templateUrl: 'src/app/components/cardDetailsWidget/cardDetailsWidget.html'
};
}]);
})();