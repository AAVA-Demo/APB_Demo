(function() {
'use strict';
angular.module('creditCardApp').directive('kpiCard', function() {
return {
restrict: 'E',
scope: {
title: '@',
value: '=',
icon: '@',
color: '@'
},
template: '<div class="kpi-card"><div class="icon" ng-style="{color: color}">{{icon}}</div><h3>{{title}}</h3><div class="value" ng-style="{color: color}">{{value | currency}}</div></div>'
};
});
})();