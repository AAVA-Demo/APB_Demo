(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="spendingChart"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(item){return item.category;});
var amounts=newData.map(function(item){return item.amount;});
var colors=['#3498db','#e74c3c','#f39c12','#2ecc71','#9b59b6','#1abc9c','#34495e','#e67e22','#95a5a6'];
if(chart)chart.destroy();
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{data:amounts,backgroundColor:colors}]
},
options:{
responsive:true,
maintainAspectRatio:false,
legend:{position:'bottom'},
onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
alert('Category: '+labels[index]+', Amount: ₹'+amounts[index]);
}
}
}
});
}
},true);
}
};
}]);
})();