(function(){
'use strict';
angular.module('creditCardApp').component('categoryBreakdown',{
bindings:{categoryData:'<'},
template:'<canvas id="categoryChart" width="400" height="200"></canvas>',
controller:['$element','$timeout',function($element,$timeout){
var ctrl=this;
var chart=null;
ctrl.$onChanges=function(changes){
if(changes.categoryData&&ctrl.categoryData&&ctrl.categoryData.length>0){
$timeout(function(){
var canvas=$element.find('canvas')[0];
var ctx=canvas.getContext('2d');
if(chart)chart.destroy();
var labels=ctrl.categoryData.map(function(d){return d.categoryName;});
var data=ctrl.categoryData.map(function(d){return d.totalAmount;});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
},100);
}
};
}]
});
})();