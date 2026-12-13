(function() {
'use strict';
angular.module('creditCardApp.analytics').directive('chartDirective', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {
config: '='
},
template: '<canvas></canvas>',
link: function(scope, element, attrs) {
let chart = null;
const canvas = element.find('canvas')[0];
scope.$watch('config', function(newConfig) {
if (newConfig) {
$timeout(function() {
if (chart) {
chart.destroy();
}
const ctx = canvas.getContext('2d');
chart = new Chart(ctx, newConfig);
}, 0);
}
});
scope.$on('$destroy', function() {
if (chart) {
chart.destroy();
}
});
}
};
}]);
})();