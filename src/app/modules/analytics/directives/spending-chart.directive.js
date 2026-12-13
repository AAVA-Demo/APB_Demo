(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',['$timeout',function($timeout){
return{restrict:'E',scope:{data:'<',onDrillDown:'&'},template:'<canvas id="spendingChart" width="400" height="200"></canvas>',link:function(scope,element,attrs){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
$timeout(function(){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=[];
var amounts=[];
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
angular.forEach(newData,function(cat,idx){
labels.push(cat.categoryName);
amounts.push(cat.totalAmount);
});
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:amounts,backgroundColor:colors}]},options:{responsive:true,onClick:function(evt,item){
if(item.length>0){
var idx=item[0]._index;
scope.onDrillDown({category:newData[idx]});
scope.$apply();
}
}}});
},100);
}
});
}};
}]);
spendingChart.$inject=['$timeout'];
})();